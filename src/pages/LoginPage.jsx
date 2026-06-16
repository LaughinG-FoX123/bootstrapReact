import { useState } from "react";
import { Container, FloatingLabel, Form, Spinner } from "react-bootstrap";







export default function LoginPage({login}) {
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState()

    const [username, setUsername] = useState()
    const [password, setpassword] = useState()

    async function handleSubmit(params) {
        setIsLoading(true)
        setError(null)
        try {
            let responce = await fetch('http://localhost:3000/api/login', {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    'username': username,
                    'password': password,
                }),
            })

            let data = await responce.json();
            setIsLoading(false)
            console.log(data);

            

            if(data?.error) {
                setError(data.error)
            } else {
                login(data.token)
            }
        } catch (error) {
            setError(e.message)
        }
    }

    return (
        <Container>
            <h1 className="mt-4 mb-5">Страница Авторизации</h1>

            <FloatingLabel controlId="floatingInput" label="Имя пользователя" className="mb-3">
                <Form.Control type="text" name="username" value={username} onInput={(e) => { setUsername(e.target.value)}}/>
            </FloatingLabel>
            <FloatingLabel controlId="floatingPassword" label="Пароль">
                <Form.Control type="password" name="password" value={password} onInput={(e) => { setpassword(e.target.value)}} />
            </FloatingLabel>

            <button className="btn btn-outline-dark mt-4 w-100" onClick={handleSubmit} disabled={isLoading}>
                {isLoading ? <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    />:
                    'Войти'}
            </button>
        </Container>
    )
}