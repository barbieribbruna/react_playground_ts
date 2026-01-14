import { useEffect, useState } from "react";

function Tarefa() {

    // variáveis de estado
    const [completada, setCompletada] = useState(false);
    const [tarefa, setTarefa] = useState('');

    function handleCompletada() {
        setCompletada(!completada);
    }

    useEffect(() => {

        if (completada == true) {
            setTarefa('Tarefa concluída com sucesso!');
        } 

    }, [completada]);  // monitora a variável completada nas variáveis de estado

    return (
        <div>
            <h2>Componente Tarefa</h2>
            <h3>{tarefa}</h3>
            <p>Conclua a tarefa</p>
            <button onClick={handleCompletada}>Concluir Tarefa</button>
        </div>
    )
}

export default Tarefa