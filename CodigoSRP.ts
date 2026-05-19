class Usuario2 {
    constructor(
        public nombre: string,
        public email: string
    ) {}
    
    validarEmail(): boolean {
        return this.email.includes("@");
    }
}

class UsuarioRepositorio {
    guardar(usuario: Usuario2): void {
        console.log(`Guardando ${usuario.nombre} en BD`);
    }
    
    cargar(id: string | number): void {
        // Lógica para cargar usuario
    }
}

class EmailService {
    enviarEmail(usuario: Usuario2, mensaje: string): void {
        console.log(`Enviando email a ${usuario.email}: ${mensaje}`);
    }
}

// Uso
const usuario = new Usuario2("Juan", "juan@email.com");
const repositorio = new UsuarioRepositorio();
const emailService = new EmailService();

repositorio.guardar(usuario);
emailService.enviarEmail(usuario, "Bienvenido!");