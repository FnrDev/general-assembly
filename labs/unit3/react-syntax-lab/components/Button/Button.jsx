import './Button.css'

function Button() {
    function handleClick() {
        console.log('Button got clicked')
    }

    return (
        <p onClick={handleClick} className="button-upload">Upload</p>
    )
}

export default Button