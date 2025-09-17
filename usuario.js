class Persona {
    constructor(id, nombre, apellido, localizacion) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.localizacion = localizacion;
    }

    // Getters
    getId() {
        return this.id;
    }

    getNombre() {
        return this.nombre;
    }

    getApellido() {
        return this.apellido;
    }

    getLocalizacion() {
        return this.localizacion;
    }

    getNombreCompleto() {
        return `${this.nombre} ${this.apellido}`;
    }

    // Setters
    setNombre(nombre) {
        this.nombre = nombre;
    }

    setApellido(apellido) {
        this.apellido = apellido;
    }

    setLocalizacion(localizacion) {
        this.localizacion = localizacion;
    }
}

// Clase Producto
class Producto {
    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = parseFloat(precio);
    }

    // Getters
    getId() {
        return this.id;
    }

    getNombre() {
        return this.nombre;
    }

    getPrecio() {
        return this.precio;
    }

    // Setters
    setNombre(nombre) {
        this.nombre = nombre;
    }

    setPrecio(precio) {
        this.precio = parseFloat(precio);
    }
}

// Clase Factura
class Factura {
    constructor(id, fecha, productos, cliente) {
        this.id = id;
        this.fecha = fecha;
        this.productos = productos || [];
        this.cliente = cliente;
    }

    // Getters
    getId() {
        return this.id;
    }

    getFecha() {
        return this.fecha;
    }

    getProductos() {
        return this.productos;
    }

    getCliente() {
        return this.cliente;
    }

    // Setters
    setFecha(fecha) {
        this.fecha = fecha;
    }

    setProductos(productos) {
        this.productos = productos;
    }

    setCliente(cliente) {
        this.cliente = cliente;
    }

    // Métodos adicionales
    agregarProducto(producto) {
        this.productos.push(producto);
    }

    getTotal() {
        return this.productos.reduce((total, producto) => {
            return total + producto.getPrecio();
        }, 0);
    }

    getIva(porcentaje = 0.19) {
        return this.getTotal() * porcentaje;
    }

    getSubtotal() {
        return this.getTotal() - this.getIva();
    }
}

