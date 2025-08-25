# AWS S3 Configuration

Para que la funcionalidad de gestión de imágenes funcione correctamente, necesitas configurar las siguientes variables de entorno en tu archivo `.env`:

## Variables de Entorno Requeridas

```env
# AWS S3 Configuration
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_REGION=us-east-1
AWS_S3_BUCKET=travcoding-hotel-resources
```

## Configuración de AWS S3

### 1. Crear un Bucket S3
- Ve a la consola de AWS S3
- Crea un nuevo bucket llamado `travcoding-hotel-resources` (o el nombre que prefieras)
- Configura el bucket para acceso público si es necesario

### 2. Configurar Permisos del Bucket
Asegúrate de que el bucket tenga la siguiente política de CORS:

```json
[
    {
        "AllowedHeaders": [
            "*"
        ],
        "AllowedMethods": [
            "GET",
            "PUT",
            "POST",
            "DELETE"
        ],
        "AllowedOrigins": [
            "*"
        ],
        "ExposeHeaders": []
    }
]
```

### 3. Crear un Usuario IAM
- Ve a la consola de AWS IAM
- Crea un nuevo usuario con acceso programático
- Asigna la política `AmazonS3FullAccess` o crea una política personalizada

### 4. Obtener las Credenciales
- Copia el Access Key ID y Secret Access Key del usuario IAM
- Agrégalos a tu archivo `.env`

## Funcionalidades Disponibles

Una vez configurado, podrás:

- **Subir imágenes**: Arrastrar y soltar o seleccionar archivos
- **Editar metadatos**: Nombre, ancho, hero image
- **Eliminar imágenes**: Con confirmación
- **Visualizar imágenes**: Preview en tiempo real

## Estructura de Archivos en S3

Las imágenes se organizan en S3 de la siguiente manera:
```
travcoding-hotel-resources/
├── 383823/
│   ├── 1703123456789-image1.jpg
│   ├── 1703123456790-image2.jpg
│   └── ...
├── 3794623/
│   ├── 1703123456791-image1.jpg
│   └── ...
└── ...
```

## Límites

- **Tamaño máximo**: 10MB por imagen
- **Formatos soportados**: JPG, PNG, GIF, WebP
- **Resoluciones**: 70px, 350px, 1000px

