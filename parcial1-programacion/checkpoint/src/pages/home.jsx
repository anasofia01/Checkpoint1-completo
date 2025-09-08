import { useState } from 'react';
import BuscadorLibros from '../components/buscadorLibros/buscadorLibros';
import ListaLibros from '../components/listaLibros/listaLibros';
import { dataLibros } from '../services/data';
import './home.css';

const Home = () => {
	const [libros, setLibros] = useState([]);
	const [cargando, setCargando] = useState(false);
	const [error, setError] = useState('');
	const [listaLectura, setListaLectura] = useState([]);

	const traerLibros = async (query) => {
		setCargando(true);
		setError('');
		try {
			const results = await dataLibros(query);
			if (results.length === 0) setError('No se encontraron resultados');
			setLibros(results);
		} catch {
			setError('Algo salió mal al buscar los libros');
		} finally {
			setCargando(false);
		}
	};

	const agregaLibroALaLista = (libro) => {
		setListaLectura([...listaLectura, { ...libro, estado: 'Pendiente', notes: '' }]);
	};

	const actualizarLibro = (libroActualizado) => {
		const nuevaLista = listaLectura.map((book) => (book.key === libroActualizado.key ? libroActualizado : book));
		setListaLectura(nuevaLista);
	};

	const eliminarLibro = (libroAEliminar) => {
		const nuevaLista = listaLectura.filter((book) => book !== libroAEliminar);
		setListaLectura(nuevaLista);
	};

	return (
		<div className='home-container'>
			<header className='home-header'>
				<h1 className='home-title'>📚 Mi App de Libros</h1>
			</header>

			<section className='home-search'>
				<BuscadorLibros
					libros={libros}
					cargando={cargando}
					error={error}
					traerLibros={traerLibros}
					agregaLibroALaLista={agregaLibroALaLista}
				/>
			</section>

			<section className='home-list'>
				<ListaLibros listaLectura={listaLectura} actualizarLibro={actualizarLibro} eliminarLibro={eliminarLibro} />
			</section>
		</div>
	);
};

export default Home;
