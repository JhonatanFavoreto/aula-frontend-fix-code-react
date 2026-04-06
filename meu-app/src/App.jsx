import './App.css';
import CartaoUsuario from './exercicios/Exercicio-01';
import ContadorTravado from './exercicios/Exercicio-02';
import ListaInvisivel from './exercicios/Exercicio-03';
import PainelAlunos from './exercicios/Exercicio-04';
import ListagemAntiga from './exercicios/Exercicio-05';
import AlertaPerigoso from './exercicios/Exercicio-06';
import Exercicio07 from './exercicios/Exercicio-07';
import Exercicio08 from './exercicios/Exercicio-08';
import Exercicio09 from './exercicios/Exercicio-09';
import Exercicio10 from './exercicios/Exercicio-10';
import Exercicio11 from './exercicios/Exercicio-11';
import Exercicio12 from './exercicios/Exercicio-12';
import Exercicio13 from './exercicios/Exercicio-13';
import Exercicio14 from './exercicios/Exercicio-14';
import Exercicio15 from './exercicios/Exercicio-15';

export default function App() {
    return (
        <main className="app-exercicios">
            <CartaoUsuario nomePerfil="Aluno" idade={19} />
            <ContadorTravado />
            <ListaInvisivel />
            <PainelAlunos />
            <ListagemAntiga />
            <AlertaPerigoso />
            <Exercicio07 />
            <Exercicio08 />
            <Exercicio09 />
            <Exercicio10 />
            <Exercicio11 />
            <Exercicio12 />
            <Exercicio13 />
            <Exercicio14 />
            <Exercicio15 />
        </main>
    );
}
