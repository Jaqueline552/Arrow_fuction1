const login = () => {
    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    const usuarioCorrecto = "admin";
    const passwordCorrecto = "1234";

    if (usuario === "" || password === "") {
        error.textContent = "Completa todos los campos";
        return;
    }

    if (usuario === usuarioCorrecto && password === passwordCorrecto){
        error.textContent = "";
        alert("Ingresó correctamente");
    } else{
        error.textContent = "Usuario o contraseña incorrectos";
    }
}