import jwt
import datetime
from functools import wraps
from flask import Flask, request, jsonify
from flask_cors import CORS
from sqlalchemy.exc import IntegrityError
from models import db, User
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})


app.config['SQLALCHEMY_DATABASE_URI']='sqlite:///users.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

app.config['SECRET_KEY'] = 'mi_clave_supersecreta'

with app.app_context():
    db.create_all()


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        if 'Authorization' in request.headers:
            auth_header = request.headers['Authorization']
            if auth_header.startswith("Bearer "):
                token = auth_header.split(" ")[1]
        
        if not token:
            return jsonify({"message": "Token faltante"}), 401
        
        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            current_user = User.query.get(data["user_id"])
            if not current_user:
                return jsonify({"message": "Usuario no encontrado"}), 401
        except Exception as e:
            print("Error token:", e)
            return jsonify({"message": "Token inválido o expirado"}), 401        
        return f(current_user, *args, **kwargs)
    return decorated

# Crear usuario (POST)
@app.route("/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not username or not email or not password:
        return jsonify({"message": "Todos los campos son obligatorios"}), 400
    
    if User.query.filter_by(email=email).first():
        return jsonify({"message": "Email ya registrado"}), 400
    
    hashed_password = generate_password_hash(password)

    try:
        new_user = User(username=username, email=email, password=hashed_password)
        db.session.add(new_user)
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"message":"Ese email ya esta registrado"}), 409

    return jsonify({"message": f"Usuario {username} registrado correctamente!"}), 201

# Listar todos los usuarios (GET)
@app.route("/users", methods=["GET"])
@token_required
def get_users():
    users = User.query.all()
    result = [{"id": u.id, "username": u.username, "email": u.email} for u in users]
    return jsonify(result), 200


# Traer usuario x ID (GET)
@app.route("/users/<int:user_id>", methods=["GET"])
def get_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message":"Usuario no encontrado"}), 404
    return jsonify({"id": user.id, "username": user.username, "email": user.email}), 200

# Actualizar usuario(PUT)
@app.route("/users/<int:user_id>", methods=["PUT"])
def update_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "Usuario no encontrado"}), 404
    data = request.json
    user.username = data.get("username", user.username)
    user.email = data.get("email", user.email)
    new_password = data.get("password")
    if new_password:
        user.password = generate_password_hash(new_password)

    db.session.commit()
    return jsonify({"message": f"Usuario {user.username} actualizado correctamente!"}), 200

# Eliminar usuario(DELETE)
@app.route("/users/<int:user_id>", methods=["DELETE"])
def delete_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return jsonify({"message": "Usuario no encontrado"}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({"message": f"Usuario {user.username} eliminado correctamente!"}), 200

@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()
    if not user or not check_password_hash(user.password, password):
            return jsonify({"message": "Email o contraseña incorrecta"}), 401
    
    token = jwt.encode(
        {
            "user_id": user.id,
            "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)
        },
        app.config['SECRET_KEY'],
        algorithm="HS256"
    )
    
    return jsonify({
    "token": token,
    "user": {
        "id": user.id,
        "username": user.username,
        "email": user.email
    }
}), 200

if __name__ == "__main__":
    app.run(debug=True)