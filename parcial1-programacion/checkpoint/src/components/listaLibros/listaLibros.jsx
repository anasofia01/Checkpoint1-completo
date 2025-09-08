import { useState } from 'react';
import './listaLibros.css';

const ListaLibros = ({ listaLectura, actualizarLibro, eliminarLibro }) => {
	if (listaLectura.length === 0) return <p className='lista-vacia'>Tu lista de lectura está vacía</p>;

	return (
		<div className='lista-lectura-container'>
			<h2 className='lista-titulo'>Mi Lista de Lectura</h2>
			<div className='lista-libros'>
				{listaLectura.map((libro) => (
					<LibroItem key={libro.key} libro={libro} actualizarLibro={actualizarLibro} eliminarLibro={eliminarLibro} />
				))}
			</div>
		</div>
	);
};

const LibroItem = ({ libro, actualizarLibro, eliminarLibro }) => {
	const [editMode, setEditMode] = useState(false);
	const [estado, setEstado] = useState(libro.estado);
	const [notes, setNotes] = useState(libro.notes);

	const handleUpdate = () => {
		actualizarLibro({ ...libro, estado, notes });
		setEditMode(false);
	};

	return (
		<div className='libro-card'>
			<h4 className='libro-titulo'>{libro.title}</h4>
			<p className='libro-autor'>
				Autor: {Array.isArray(libro.author_name) ? libro.author_name.join(', ') : libro.author_name}
			</p>
			<p className='libro-anio'>Año: {libro.first_publish_year || 'N/A'}</p>

			{!editMode ? (
				<div className='libro-detalles'>
					<p>
						<strong>Estado:</strong> {libro.estado}
					</p>
					<p>
						<strong>Notas:</strong> {libro.notes || 'Sin notas'}
					</p>
					<div className='acciones'>
						<button className='btn editar' onClick={() => setEditMode(true)}>
							Editar
						</button>
						<button className='btn eliminar' onClick={() => eliminarLibro(libro)}>
							Eliminar
						</button>
					</div>
				</div>
			) : (
				<div className='libro-edicion'>
					<label>
						Estado:
						<select value={estado} onChange={(e) => setEstado(e.target.value)}>
							<option value='Pendiente'>Pendiente</option>
							<option value='Leyendo'>Leyendo</option>
							<option value='Terminado'>Terminado</option>
						</select>
					</label>

					<label>
						Notas:
						<input type='text' value={notes} onChange={(e) => setNotes(e.target.value)} />
					</label>

					<div className='acciones'>
						<button className='btn guardar' onClick={handleUpdate}>
							Guardar
						</button>
						<button className='btn cancelar' onClick={() => setEditMode(false)}>
							Cancelar
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default ListaLibros;
