
"use strict";

// SIGET: interfaz conectada a Express y SQLite.

let profesionales = {};
let seleccion = null;
let consultaActual = 0;

const $ = (id) => document.getElementById(id);

const formularioBusqueda = $("form-busqueda");
const formularioPaciente = $("form-paciente");
const formularioConsulta = $("form-consulta");
const inputIdReserva = $("id-reserva");
const resultadoConsulta = $("resultado-consulta");
const selectProfesional = $("profesional");
const inputFecha = $("fecha");
const seccionHorarios = $("seccion-horarios");
const listaHorarios = $("lista-horarios");
const mensajeHorarios = $("mensaje-horarios");
const botonContinuar = $("continuar");

const panelReserva = $("panel-reserva");
const panelDatos = $("panel-datos");
const panelConfirmacion = $("panel-confirmacion");

const hoy = new Date();
hoy.setHours(0, 0, 0, 0);

function fechaLocalISO(fecha) {
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");

    return `${anio}-${mes}-${dia}`;
}

function fechaLegible(fechaISO) {
    const [anio, mes, dia] = fechaISO.split("-").map(Number);

    return new Intl.DateTimeFormat("es-AR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric"
    }).format(new Date(anio, mes - 1, dia));
}

function mostrarPaso(numero) {
    ["paso-1", "paso-2", "paso-3"].forEach((id, indice) => {
        $(id).classList.toggle("activo", indice + 1 === numero);
    });
}

function mostrarMensaje(elemento, texto) {
    elemento.textContent = texto;
}

async function solicitarAPI(url, opciones = {}) {
    const respuesta = await fetch(url, {
        ...opciones,
        headers: {
            ...(opciones.body ? { "Content-Type": "application/json" } : {}),
            ...opciones.headers
        }
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.error || "No se pudo completar la operación.");
    }

    return datos;
}

async function cargarProfesionales() {
    const datos = await solicitarAPI("/api/profesionales");

    profesionales = {};

    selectProfesional.replaceChildren();

    const opcionInicial = document.createElement("option");
    opcionInicial.value = "";
    opcionInicial.textContent = "Seleccioná un profesional";
    selectProfesional.appendChild(opcionInicial);

    datos.forEach((profesional) => {
        profesionales[String(profesional.id)] = profesional;

        const opcion = document.createElement("option");
        opcion.value = String(profesional.id);
        opcion.textContent =
            `${profesional.nombre} — ${profesional.especialidad}`;

        selectProfesional.appendChild(opcion);
    });
}

function limpiarSeleccion() {
    seleccion = null;
    botonContinuar.disabled = true;

    document.querySelectorAll(".horario").forEach((boton) => {
        boton.classList.remove("seleccionado");
        boton.setAttribute("aria-pressed", "false");
    });
}

async function consultarHorarios() {
    const numeroConsulta = ++consultaActual;
    const profesionalId = selectProfesional.value;
    const fecha = inputFecha.value;

    limpiarSeleccion();
    listaHorarios.replaceChildren();
    mostrarMensaje(mensajeHorarios, "");

    if (!profesionalId || !fecha) {
        seccionHorarios.hidden = true;
        return;
    }

    if (fecha < fechaLocalISO(hoy)) {
        seccionHorarios.hidden = false;
        mostrarMensaje(
            mensajeHorarios,
            "Seleccioná una fecha de hoy en adelante."
        );
        return;
    }

    seccionHorarios.hidden = false;
    mostrarMensaje(mensajeHorarios, "Consultando disponibilidad...");

    try {
        const datos = await solicitarAPI(
            `/api/turnos?profesionalId=${encodeURIComponent(profesionalId)}` +
            `&fecha=${encodeURIComponent(fecha)}`
        );

        // Evita mostrar una respuesta antigua si cambió la selección.
        if (numeroConsulta !== consultaActual) return;

        listaHorarios.replaceChildren();

        const titulo = document.createElement("p");
        titulo.className = "texto-confirmacion";
        titulo.textContent =
            `Disponibilidad para el ${fechaLegible(fecha)}.`;

        listaHorarios.appendChild(titulo);

        const contenedorBotones = document.createElement("div");
        contenedorBotones.className = "lista-horarios";

        datos.turnos.forEach((turno) => {
            const boton = document.createElement("button");

            boton.type = "button";
            boton.className = "horario";
            boton.textContent = turno.disponible
                ? turno.hora
                : `${turno.hora} · Ocupado`;

            boton.disabled = !turno.disponible;
            boton.setAttribute("aria-pressed", "false");

            if (turno.disponible) {
                boton.addEventListener("click", () => {
                    limpiarSeleccion();

                    seleccion = {
                        profesionalId,
                        fecha,
                        hora: turno.hora
                    };

                    boton.classList.add("seleccionado");
                    boton.setAttribute("aria-pressed", "true");
                    botonContinuar.disabled = false;

                    mostrarMensaje(
                        mensajeHorarios,
                        `Seleccionaste las ${turno.hora}.`
                    );
                });
            }

            contenedorBotones.appendChild(boton);
        });

        listaHorarios.appendChild(contenedorBotones);

        const aclaracion = document.createElement("p");
        aclaracion.className = "texto-confirmacion";
        aclaracion.textContent =
            "La disponibilidad se consulta en el servidor SIGET.";

        listaHorarios.appendChild(aclaracion);

        mostrarMensaje(mensajeHorarios, "");
    } catch (error) {
        if (numeroConsulta !== consultaActual) return;

        mostrarMensaje(
            mensajeHorarios,
            `No se pudo consultar la disponibilidad: ${error.message}`
        );
    }
}

function agregarDatoResumen(contenedor, etiqueta, valor) {
    const fila = document.createElement("div");
    fila.className = "dato-resumen";

    const titulo = document.createElement("span");
    titulo.textContent = etiqueta;

    const dato = document.createElement("strong");
    dato.textContent = valor;

    fila.append(titulo, dato);
    contenedor.appendChild(fila);
}

function mostrarResumenSeleccion() {
    const contenedor = $("resumen-seleccion");
    contenedor.replaceChildren();

    const profesional = profesionales[seleccion.profesionalId];

    agregarDatoResumen(contenedor, "Profesional", profesional.nombre);
    agregarDatoResumen(
        contenedor,
        "Especialidad",
        profesional.especialidad
    );
    agregarDatoResumen(
        contenedor,
        "Fecha",
        fechaLegible(seleccion.fecha)
    );
    agregarDatoResumen(contenedor, "Horario", seleccion.hora);
}

formularioBusqueda.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (!formularioBusqueda.reportValidity()) return;

    await consultarHorarios();
});

selectProfesional.addEventListener("change", consultarHorarios);
inputFecha.addEventListener("change", consultarHorarios);

botonContinuar.addEventListener("click", () => {
    if (!seleccion) {
        mostrarMensaje(
            mensajeHorarios,
            "Primero seleccioná un horario disponible."
        );
        return;
    }

    mostrarResumenSeleccion();

    panelReserva.hidden = true;
    panelDatos.hidden = false;
    panelConfirmacion.hidden = true;

    mostrarPaso(2);
    $("nombre").focus();
});

$("volver-horarios").addEventListener("click", () => {
    panelDatos.hidden = true;
    panelReserva.hidden = false;

    mostrarPaso(1);
    consultarHorarios();
    selectProfesional.focus();
});

formularioPaciente.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    mostrarMensaje($("mensaje-validacion"), "");

    if (!formularioPaciente.reportValidity()) return;

    if (!seleccion) {
        mostrarMensaje(
            $("mensaje-validacion"),
            "Volvé a seleccionar un horario."
        );
        return;
    }

    const botonEnviar = formularioPaciente.querySelector(
        'button[type="submit"]'
    );

    if (botonEnviar) botonEnviar.disabled = true;

    try {
        const reserva = await solicitarAPI("/api/reservas", {
            method: "POST",
            body: JSON.stringify({
                profesionalId: Number(seleccion.profesionalId),
                fecha: seleccion.fecha,
                hora: seleccion.hora,
                paciente: $("nombre").value.trim(),
                documento: $("documento").value.trim(),
                email: $("correo").value.trim(),
                telefono: $("telefono").value.trim()
            })
        });

        mostrarConfirmacion(reserva.reserva);
    } catch (error) {
        mostrarMensaje(
            $("mensaje-validacion"),
            error.message
        );

        if (error.message.includes("reservado")) {
            panelDatos.hidden = true;
            panelReserva.hidden = false;

            mostrarPaso(1);
            await consultarHorarios();
        }
    } finally {
        if (botonEnviar) botonEnviar.disabled = false;
    }
});

function mostrarConfirmacion(reserva) {
    const contenedor = $("detalle-reserva");
    contenedor.replaceChildren();

    agregarDatoResumen(
        contenedor,
        "Código de reserva",
        String(reserva.id)
    );
    agregarDatoResumen(contenedor, "Paciente", reserva.paciente);
    agregarDatoResumen(contenedor, "Profesional", reserva.profesional);
    agregarDatoResumen(
        contenedor,
        "Especialidad",
        reserva.especialidad
    );
    agregarDatoResumen(
        contenedor,
        "Fecha",
        fechaLegible(reserva.fecha)
    );
    agregarDatoResumen(contenedor, "Horario", reserva.hora);

    panelReserva.hidden = true;
    panelDatos.hidden = true;
    panelConfirmacion.hidden = false;

    mostrarPaso(3);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

$("nueva-reserva").addEventListener("click", () => {
    formularioPaciente.reset();
    formularioBusqueda.reset();

    seleccion = null;
    consultaActual++;

    panelConfirmacion.hidden = true;
    panelDatos.hidden = true;
    panelReserva.hidden = false;

    seccionHorarios.hidden = true;
    listaHorarios.replaceChildren();

    mostrarMensaje(mensajeHorarios, "");
    mostrarMensaje($("mensaje-validacion"), "");

    mostrarPaso(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
});

formularioConsulta.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    resultadoConsulta.replaceChildren();
    resultadoConsulta.className = "";

    if (!formularioConsulta.reportValidity()) return;

    const id = inputIdReserva.value.trim();

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id))) {
        resultadoConsulta.className = "mensaje";
        mostrarMensaje(
            resultadoConsulta,
            "Ingresá un número de reserva válido."
        );
        return;
    }

    const boton = formularioConsulta.querySelector(
        'button[type="submit"]'
    );

    if (boton) boton.disabled = true;

    try {
        const datos = await solicitarAPI(
            `/api/reservas/${encodeURIComponent(id)}`
        );

        const reserva = datos.reserva;

        resultadoConsulta.replaceChildren();
        resultadoConsulta.className = "detalle-reserva";

        agregarDatoResumen(
            resultadoConsulta,
            "Código de reserva",
            String(reserva.id)
        );
        agregarDatoResumen(
            resultadoConsulta,
            "Paciente",
            reserva.paciente
        );
        agregarDatoResumen(
            resultadoConsulta,
            "Profesional",
            reserva.profesional
        );
        agregarDatoResumen(
            resultadoConsulta,
            "Especialidad",
            reserva.especialidad
        );
        agregarDatoResumen(
            resultadoConsulta,
            "Fecha",
            fechaLegible(reserva.fecha)
        );
        agregarDatoResumen(
            resultadoConsulta,
            "Horario",
            reserva.hora
        );

    } catch (error) {
        resultadoConsulta.replaceChildren();
        resultadoConsulta.className = "mensaje";
        mostrarMensaje(resultadoConsulta, error.message);

    } finally {
        if (boton) boton.disabled = false;
    }
});

async function iniciarSIGET() {
    inputFecha.min = fechaLocalISO(hoy);
    botonContinuar.disabled = true;
    mostrarPaso(1);

    try {
        await cargarProfesionales();
    } catch (error) {
        selectProfesional.disabled = true;
        mostrarMensaje(
            mensajeHorarios,
            "No se pudo conectar con SIGET. Verificá que el servidor esté activo."
        );
    }
}

iniciarSIGET();
