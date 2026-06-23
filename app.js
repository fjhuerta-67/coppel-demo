function loginUsuario(email, password) {
    console.log("Iniciando proceso de autenticación...");
    
    // BUG SENCILLO: Falta una 's' en la variable password ('pasword')
    if (email === "admin@vibe.com" && password === "12345") { 
        return { status: "success", token: "vibe-token-2026" };
    }
    return { status: "error", message: "Credenciales incorrectas" };
}

module.exports = { loginUsuario };
