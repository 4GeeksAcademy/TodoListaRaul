import React, { useState } from "react";


const Todolist = () => {
    const [inputValue, setInputValue] = useState("");
    const [list, setList] = useState([]);

    const deleteTodo = (index) => {
        const updatedList = list.filter((_, i) => i !== index);
        setList(updatedList);
    };

    return (
        <div className="container-fluid d-flex flex-column align-items-center mt-5">
            <h1>TodoList</h1>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => {						//Captura lo que el usuario escribe, cada letra se guarda en un inputValue
                    setInputValue(e.target.value)

                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {                //Le indico si es la tecla "Enter". El código solo se ejecuta si pulsas Enter sino no hace nada.
                        setList([...list, inputValue]);     //Añado el texto actual al array uso el Spread operator -> ... // Ejemplo: Si list fuera ["comer"] e inputValue ["dormir"] el nuevo array sería ["comer", "dormir"]
                        setInputValue("");                  //Limpio el cuadro para la siguiente tarea.
                    }

                }}
                placeholder="¿Que tengo que hacer?"
            />

            <ul className="list-group w-50 mt-3">
                {list.length === 0 ? (                      //Si es verdad (no hay) muestrame la <li>
                    <li className="list-group-item text-muted">No hay tareas, añadir tareas</li>
                ) : (                                       //Sino es verdad (hay tareas) recorre el array con .map y muestramelas todas
                    list.map((item, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            {item}
                            <span
                                className="text-danger"
                                style={{ cursor: "pointer" }}
                                onClick={() => deleteTodo(index)}
                            >
                                X
                            </span>
                        </li>
                    ))
                )}
            </ul>
            <div className="p-2 text-muted border-top bg-white" style={{ fontSize: "12px" }}>
                {list.length} item{list.length !== 1 ? "s" : ""} left
            </div>
        </div>
    );
};

export default Todolist;