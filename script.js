function actualizar() {
    document.getElementById("listaProductos").innerHTML =
        productos.map((p, i) => `<tr>
        <td>${p.nombre}</td>
        <td>RD$ ${p.precio.toFixed(2)}</td>
        <td>${p.cantidad}</td>
        <td><button onclick="eliminarProducto(${i})">Eliminar</button></td>
        </tr>`).join("");

    document.getElementById("listaClientes").innerHTML =
        clientes.map(c => `<tr><td>${c.nombre}</td><td>${c.telefono}</td></tr>`).join("");

    document.getElementById("listaVentas").innerHTML =
        ventas.map(v => `<tr>
        <td>${v.fecha}</td><td>${v.producto}</td>
        <td>${v.cantidad}</td><td>RD$ ${v.total.toFixed(2)}</td>
        </tr>`).join("");

    document.getElementById("totalProductos").textContent = productos.length;
    document.getElementById("totalClientes").textContent = clientes.length;
    document.getElementById("totalVentas").textContent = ventas.length;

    document.getElementById("totalDinero").textContent =
        "RD$ " + ventas.reduce((s, v) => s + v.total, 0).toFixed(2);
}

actualizar();