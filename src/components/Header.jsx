import { Container, Nav, Navbar } from "react-bootstrap";
import { NavLink } from "react-router";


export default function Header({user, logout}) {

    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <NavLink className='navbar-brand' to='/'> Мой любимы сайт) </NavLink>
                <Nav className="me-auto">
    
                    <NavLink className='nav-link' to='/'> Главная </NavLink>
                    { !user
                    ? <NavLink className='nav-link' to='/login'> Войти </NavLink>
                    : <NavLink className='nav-link' onClick={() => logout()}> Выйти </NavLink>}

                </Nav>
            </Container>
        </Navbar>

    );
}