const { loginUsuario } = require('./app');

console.log("Ejecutando pruebas del sistema...");
try {
    const resultado = loginUsuario("admin@vibe.com", "12345");
    if (resultado.status === "success") {
        console.log("✅ PRUEBA PASADA: Login exitoso.");
    } else {
        throw new Error("El login falló inesperadamente.");
    }
} catch (error) {
    console.error("❌ PRUEBA FALLIDA:", error.message);
    process.exit(1);
}
