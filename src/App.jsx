import { use, useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Card from 'react-bootstrap/Card';
import { CardText, Col, Row } from 'react-bootstrap'


function App() {
  
  const [data,setdata]=useState([])
  const fetchdata=async()=>{
    try{
    const res=await fetch('/restaurants.json')
    // console.log(res)
    const result=await res.json()
    // console.log(result)
    setdata (result.restaurants)
  
    }
    catch(e){
       console.log(e)
    }
   
  }
useEffect(()=>{fetchdata()},[])
console.log(data)
  return (
    <div className='bg-black'>
  
    <Navbar className="bg-dark" >
        <Container>
          <Navbar.Brand className='text-light'><span className='text-danger' >R</span>estaurent</Navbar.Brand>
        </Container>
      </Navbar>

<Row>
  {data.map((data,index)=>(
  <Col  key={data.id} sm={6} md={4} lg={3}>
       <Card style= {{ width: '18rem',backgroundColor:'black',color:'white' }}>
      <Card.Img variant="top" src={data.photograph}/>
      <Card.Body>
        <Card.Title >{data.name}</Card.Title>
        <Card.Text>
          {data.address}
        </Card.Text><Card.Text>{data.neighborhood}</Card.Text>
      </Card.Body>
    </Card>
    </Col>
    ))}
  </Row>
     </div>
  )
}

export default App
