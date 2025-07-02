const Form = ({getWeather}) => {
    const getCity = e => {
        e.preventDefault();
        const city = e.currentTarget.city.value.trim();
        getWeather(city);
    }
    return (
        <form onSubmit={getCity}>
            <input name={'city'} type="text" placeholder='City name'/>
            <button type={"submit"}>Get weather</button>
        </form>

    );
};

export default Form;