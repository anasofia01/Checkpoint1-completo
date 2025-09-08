import { useState } from 'react';
import CardLibro from '../tarjeta/tarjeta';
import './buscadorLibros.css';

const BuscadorLibros = ({ libros, cargando, error, traerLibros, agregaLibroALaLista }) => {
	const [query, setQuery] = useState('');

	return (
		<div className='buscador-wrapper'>
			<div className='buscador-container'>
				<input
					className='buscador-input'
					type='text'
					value={query}
					onChange={(e) => setQuery(e.target.value)}
					placeholder='Escribe el libro que estás buscando...'
				/>
				<button className='buscador-button' onClick={() => traerLibros(query)}>
					Buscar
				</button>
			</div>

			{cargando && <p className='buscador-loading'>Cargando...</p>}
			{error && <p className='buscador-error'>{error}</p>}

			<div className='buscador-resultados'>
				{libros.map((libro) => (
					<CardLibro key={libro.key} libro={libro} agregaLibroALaLista={agregaLibroALaLista} />
				))}
			</div>
		</div>
	);
};

export default BuscadorLibros;
