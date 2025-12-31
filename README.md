# Bus Autonomo API

Este proyecto es un servidor backend en Node.js para la gestión de vehículos y rutas. Provee una API REST que permite consultar información de vehículos, su ubicación en tiempo real y detalles de rutas.

## Requisitos Previos

*   **Node.js**: Versión 14 o superior.
*   **MySQL**: Acceso a la base de datos `xonebusmelasrozas`.

## Instalación

1.  **Clonar el repositorio** o copiar los archivos al servidor.
2.  **Instalar dependencias**:
    Abre una terminal en la carpeta del proyecto y ejecuta:
    ```bash
    npm install
    ```

## Configuración (.env)

Crea un archivo llamado `.env` en la raíz del proyecto (si no existe) y configura las siguientes variables:

```env
DB_HOST=82.223.48.179
DB_USER=emaas
DB_PASSWORD=jTnnSphKKWoPWkU6
DB_NAME=xonebusmelasrozas
DB_PORT=4408
PORT=3000
API_TOKEN=secure_token_12345
```

> **IMPORTANTE**: Asegúrate de cambiar `API_TOKEN` por un valor seguro y mantenerlo en secreto.

## Ejecución

### Modo Producción
Para iniciar el servidor normalmente:
```bash
npm start
```
El servidor se iniciará en `http://localhost:3000` (o el puerto configurado).

## Uso de la API (Seguridad)

Todas las peticiones a la API deben incluir la cabecera `x-api-token` con el valor definido en tu archivo `.env`.

**Header:**
`x-api-token: <TU_TOKEN>`

### Endpoints Principales

#### 1. Obtener Vehículos
*   **URL**: `/api/vehicles`
*   **Método**: `GET`
*   **Parámetros (Opcionales)**: `idempresa`, `idvehiculo`
*   **Ejemplo**:
    ```bash
    curl -H "x-api-token: secure_token_12345" "http://localhost:3000/api/vehicles?idempresa=8"
    ```

#### 2. Obtener Detalle de Vehículo
*   **URL**: `/api/vehicles/:id`
*   **Método**: `GET`
*   **Ejemplo**:
    ```bash
    curl -H "x-api-token: secure_token_12345" http://localhost:3000/api/vehicles/1891
    ```

#### 3. Obtener Ruta de Cita
*   **URL**: `/api/ruta/:idcita`
*   **Método**: `GET`
*   **Ejemplo**:
    ```bash
    curl -H "x-api-token: secure_token_12345" http://localhost:3000/api/ruta/6
    ```
