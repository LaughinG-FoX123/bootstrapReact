import { Button, Card, Carousel, Container, Row } from "react-bootstrap";







export default function MainPage() {
    return (
        <>
            <Carousel>
                <Carousel.Item>
                    <div className="w-100" style={{ height: '200px', backgroundColor: '#1f1f1f' }}></div>
                    <Carousel.Caption>
                        <h3>Добро пожаловать 👍👌</h3>
                        <p>На мой сайт</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="w-100" style={{ height: '200px', backgroundColor: '#1f1f1f' }}></div>
                    <Carousel.Caption>
                        <h3>Добро пожаловать 👍👌</h3>
                        <p>На мой сайт</p>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                    <div className="w-100" style={{ height: '200px', backgroundColor: '#1f1f1f' }}></div>
                    <Carousel.Caption>
                        <h3>Добро пожаловать 👍👌</h3>
                        <p>На мой сайт</p>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>

            <Container>
                <h1 className="mt-4">Главная страница</h1>

                <Row>
                    <Card className="col-lg" >
                        <Card.Body>
                            <Card.Title>Тут много интересного</Card.Title>
                            <Card.Text>
                                Данный сайт помогает всем
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>

                    <Card className="col-lg" >
                        <Card.Body>
                            <Card.Title>Тут много интересного</Card.Title>
                            <Card.Text>
                                Данный сайт помогает всем
                            </Card.Text>
                            <Button variant="primary">Go somewhere</Button>
                        </Card.Body>
                    </Card>
                </Row>

            </Container>
        </>
    )
}