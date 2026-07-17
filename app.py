import secrets
import string
from flask import Flask, render_template, request, jsonify
from zxcvbn import zxcvbn

app = Flask(__name__)

# Similar characters to exclude if requested
SIMILAR_CHARACTERS = "il1Lo0OI"

def generate_secure_password(length, use_upper, use_lower, use_digits, use_symbols, exclude_similar):
    char_pools = []
    required_chars = []

    if use_upper:
        pool = string.ascii_uppercase
        if exclude_similar:
            pool = "".join(c for c in pool if c not in SIMILAR_CHARACTERS)
        if pool:
            char_pools.append(pool)
            required_chars.append(secrets.choice(pool))

    if use_lower:
        pool = string.ascii_lowercase
        if exclude_similar:
            pool = "".join(c for c in pool if c not in SIMILAR_CHARACTERS)
        if pool:
            char_pools.append(pool)
            required_chars.append(secrets.choice(pool))

    if use_digits:
        pool = string.digits
        if exclude_similar:
            pool = "".join(c for c in pool if c not in SIMILAR_CHARACTERS)
        if pool:
            char_pools.append(pool)
            required_chars.append(secrets.choice(pool))

    if use_symbols:
        pool = string.punctuation
        if exclude_similar:
            pool = "".join(c for c in pool if c not in SIMILAR_CHARACTERS)
        if pool:
            char_pools.append(pool)
            required_chars.append(secrets.choice(pool))

    # If no character sets are selected or all pools are empty due to exclusions
    if not char_pools:
        return ""

    # Combine all allowed characters for the remaining slots
    full_pool = "".join(char_pools)
    
    # If the requested length is shorter than the minimum required types, adjust
    remaining_length = max(0, length - len(required_chars))
    
    # Generate the rest of the password
    password_list = required_chars + [secrets.choice(full_pool) for _ in range(remaining_length)]
    
    # Shuffle cryptographically to ensure required characters aren't always at the start
    secrets.SystemRandom().shuffle(password_list)
    
    return "".join(password_list)[:length]

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/generate', methods=['POST'])
def generate():
    data = request.json or {}
    
    try:
        length = int(data.get('length', 12))
        use_upper = bool(data.get('uppercase', True))
        use_lower = bool(data.get('lowercase', True))
        use_digits = bool(data.get('numbers', True))
        use_symbols = bool(data.get('symbols', False))
        exclude_similar = bool(data.get('exclude_similar', False))
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid parameters provided.'}), 400

    # Enforce realistic constraints
    if length < 6 or length > 64:
        return jsonify({'error': 'Length must be between 6 and 64 characters.'}), 400

    password = generate_secure_password(
        length, use_upper, use_lower, use_digits, use_symbols, exclude_similar
    )

    if not password:
        return jsonify({'error': 'Please select at least one character set.'}), 400

    # Evaluate strength using zxcvbn
    analysis = zxcvbn(password)
    score = analysis.get('score', 0)  # Integer 0-4
    feedback = analysis.get('feedback', {}).get('warning', '')
    
    if not feedback and analysis.get('feedback', {}).get('suggestions'):
        feedback = analysis['feedback']['suggestions'][0]

    return jsonify({
        'password': password,
        'strength': score,
        'feedback': feedback or 'Strong password' if score >= 3 else 'Weak password'
    })

if __name__ == '__main__':
    app.run(debug=True)