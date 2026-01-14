/*
    homeProps = { titulo, texto}
*/

interface homeProps {
    titulo: string;
    texto: string;
    numero_turma?: number;
    finalizado?: boolean;
}

function Home(props: homeProps) {
    return (
        <div>
            <h1>{ props.titulo }</h1>
            <h2>{ props.numero_turma }</h2>
            <p>{ props.texto }</p>
        </div>
    )
}

export default Home