// 🚀 CARGA INICIAL
document.addEventListener("DOMContentLoaded", cargarProductos);

// 🔥 REALTIME (SINCRONIZACIÓN EN TIEMPO REAL)
function iniciarRealtime() {
    supabaseClient
        .channel("stock-realtime")
        .on(
            "postgres_changes",
            {
                event: "*",
                schema: "public",
                table: "stock"
            },
            (payload) => {
                console.log("Cambio detectado:", payload);
                cargarProductos(); // 🔄 actualiza sin refrescar
            }
        )
        .subscribe();
}

// 📱 RECUPERAR CONEXIÓN (CELU / PC)
window.addEventListener("focus", cargarProductos);

document.addEventListener("visibilitychange", () => {
    if (!document.hidden) cargarProductos();
});

// 🧠 BACKUP SI FALLA REALTIME (MUY IMPORTANTE EN CELU)
setInterval(() => {
    cargarProductos();
}, 15000); // cada 15 segundos

// 🚀 INICIAR TODO
cargarProductos();
iniciarRealtime();