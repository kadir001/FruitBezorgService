
function InputField({ label, id, type = "text", register, required }) {
    return (
        <div>
            <label htmlFor={id}>{label}</label>

            <input
                type={type}
                id={id}
                {...register(id, { required })}
            />
        </div>
    );
}

export default InputField;
