

function Button ({ name = 'Button', onClick = () => { }, disabled = false, className = '' }) {
    return (
        <button onClick={onClick} disabled={disabled} className={`bg-amber-600 px-5 py-1 m-2 rounded-2xl text-white ${className}`}>{name}</button>
    )
}

export default Button