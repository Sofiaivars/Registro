from functools import wraps
from flask import request, jsonify
import jwt
from models import User
from app import app

def token_required(f):
    @wraps(f)
    def decorated()