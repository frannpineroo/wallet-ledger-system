1. Wallet Ledger System (MUY IMPORTANTE)
Este sería probablemente el mejor proyecto que puedes hacer.
Idea
Construir un backend que funcione como el “core” de una wallet/banco:
* cuentas
* balances
* transferencias
* historial
* transacciones inmutables
* double-entry bookkeeping
Tecnologías
* Node.js + TypeScript
* PostgreSQL
* Redis
* Docker
* JWT/Auth
* RabbitMQ o Kafka
* Tests
Qué demostraría
* diseño backend serio
* consistencia de datos
* arquitectura financiera
* event-driven architecture
* idempotencia
* manejo de concurrencia
Features importantes
* Crear usuarios.
* Crear wallets.
* Depositar/retiro.
* Transferencias entre usuarios.
* Ledger contable real:
    * debit
    * credit
    * immutable transactions
* Event bus:
    * transaction.completed
    * wallet.created
* Retry handling.
* Rate limiting.
* Audit logs.
Ese tipo de proyecto grita:
“entiendo sistemas financieros”.
