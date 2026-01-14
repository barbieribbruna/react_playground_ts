import { useState } from "react"

function Contador() {
    // lógica JS/TS
    const [valor, setValor] = useState(0);  // variável de estado

    function handleClick() {
        setValor(valor + 1);    // função de atualização da variável de estado
    }

    return (
        <div>
            <h2>Componente Contador</h2>
            <p>Valor atual: {valor}</p>
            <button onClick={ handleClick }>Adicionar +1</button> {/* evento de clique */}
        </div>
    )
}

export default Contador