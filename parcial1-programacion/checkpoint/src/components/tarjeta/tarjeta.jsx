import './tarjeta.css';

const CardLibro = ({ libro, agregaLibroALaLista }) => {
	const autor = libro.author_name
		? Array.isArray(libro.author_name)
			? libro.author_name.join(', ')
			: libro.author_name
		: 'Autor desconocido';

	return (
		<div className='card-libro'>
			<div className='card-libro-content'>
				<div className='card-libro-header'>
					<h4 className='card-libro-title'>{libro.title}</h4>
					<p className='card-libro-author'>by {autor}</p>
				</div>
				<div className='card-libro-footer'>
					<p className='card-libro-year'>📅 {libro.first_publish_year || 'N/A'}</p>
					<button className='card-libro-button' onClick={() => agregaLibroALaLista(libro)}>
						Agregar a Lista
					</button>
				</div>
			</div>
		</div>
	);
};

export default CardLibro;
