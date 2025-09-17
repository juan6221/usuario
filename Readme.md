# Sistema de Facturación en JavaScript

Este proyecto es un sistema básico de facturación implementado en JavaScript utilizando programación orientada a objetos (POO). El sistema incluye tres clases principales:

- `Persona`
- `Producto`
- `Factura`

## 📦 Estructura de Clases

### 👤 Clase Persona
Representa a un cliente.

**Atributos:**
- `id`: Identificador único.
- `nombre`: Nombre del cliente.
- `apellido`: Apellido del cliente.
- `localizacion`: Ubicación geográfica del cliente.

**Métodos:**
- Getters y setters para todos los atributos.
- `getNombreCompleto()`: Devuelve el nombre completo del cliente.

---

### 🛒 Clase Producto
Representa un producto que se puede facturar.

**Atributos:**
- `id`: Identificador del producto.
- `nombre`: Nombre del producto.
- `precio`: Precio del producto (convertido a `float`).

**Métodos:**
- Getters y setters para los atributos.

---

### 🧾 Clase Factura
Representa una factura que contiene varios productos y un cliente.

**Atributos:**
- `id`: Identificador de la factura.
- `fecha`: Fecha de emisión.
- `productos`: Lista de productos incluidos en la factura.
- `cliente`: Instancia de la clase `Persona`.

**Métodos:**
- Getters y setters.
- `agregarProducto(producto)`: Agrega un producto a la factura.
- `getTotal()`: Retorna el total de la factura.
- `getIva(porcentaje = 0.19)`: Calcula el IVA según el porcentaje (por defecto 19%).
- `getSubtotal()`: Retorna el subtotal (total sin IVA).

---

## 🚀 Ejemplo de Uso

```javascript
const cliente = new Persona(1, "Juan", "Pérez", "Bogotá");
const producto1 = new Producto(101, "Laptop", 2500.00);
const producto2 = new Producto(102, "Mouse", 150.00);

const factura = new Factura(5001, "2025-09-16", [], cliente);
factura.agregarProducto(producto1);
factura.agregarProducto(producto2);

console.log("Cliente:", factura.getCliente().getNombreCompleto());
console.log("Total:", factura.getTotal());
console.log("IVA:", factura.getIva());
console.log("Subtotal:", factura.getSubtotal());
