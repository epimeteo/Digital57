function Enviardatos(event) {
            event.preventDefault();

            const funcion_instruccion = document.getElementById("Introduce_la_funcion_instruccion").value;
            const tema_blog = document.getElementById("Introduce_el_tema_del_blog").value;
            const contexto_adicional = document.getElementById("Contexto_Adicional").value;
            const cliente = document.getElementById("Cliente").value;
            const myHeaders = new Headers();
            myHeaders.append("Content-Type", "application/json");

            const raw = JSON.stringify({
                "Introduce la funcion/instruccion": funcion_instruccion,
                "Introduce el tema del blog": tema_blog,
                "Contexto Adicional": contexto_adicional,
                "Cliente": cliente
            });

            const requestOptions = {
                method: "POST",
                headers: myHeaders,
                body: raw,
                redirect: "follow"
            };


            //fetch("https://code57.app.n8n.cloud/webhook-test/28c16f1d-c42e-40ce-9564-ede76bda7d8d", requestOptions)
            fetch("https://code57.app.n8n.cloud/webhook/28c16f1d-c42e-40ce-9564-ede76bda7d8d", requestOptions)
                .then(response => {
                    // 1. Convertimos la respuesta cruda a objeto JSON
                    if (response.ok) {
                        return response.json();
                    } else {
                        throw new Error("Error en el servidor");
                    }
                })
                .then(data => {
                    console.log("Datos recibidos:", data);

                    // 2. Seleccionamos el div del resultado
                    const divResultado = document.getElementById("resultado_n8n");

                    // 3. Escribimos el contenido dentro del HTML
                    divResultado.style.display = "block"; // Lo hacemos visible          
                    divResultado.innerHTML = `
                            <h3>✅ Respuesta del Agente:</h3>
                            <p><strong>Mensaje:</strong> ${data[0].output}</p>
                        `;

                    alert("¡Respuesta recibida y mostrada en pantalla!");
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert("Algo falló al recibir la respuesta.");
                });
        }
