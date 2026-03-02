import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { Container } from 'react-bootstrap';
import './ToDoForm.css'

const ToDoForm = () => {
  return (
   <Container fluid className="my-5">
  <Form className="p-4   ">
    <h3 className="mb-4 text-center fw-bold">Add New Task</h3>

    <Row className="g-3">
      <Form.Group as={Col} md={6}>
        <Form.Label className="fw-semibold">Task Title</Form.Label>
        <Form.Control
          required
          type="text"
          placeholder="Enter task title"
        />
      </Form.Group>

      <Form.Group as={Col} md={6}>
        <Form.Label className="fw-semibold">Category</Form.Label>
        <Form.Select required>
          <option value="">Select Category</option>
          <option>Web Development</option>
          <option>Study</option>
          <option>Personal</option>
          <option>Work</option>
          <option>Misc</option>
        </Form.Select>
      </Form.Group>
    </Row>

    <Row className="g-3 mt-2">
      <Form.Group as={Col} md={6}>
        <Form.Label className="fw-semibold">Due Date</Form.Label>
        <Form.Control type="date" required />
      </Form.Group>

      <Form.Group as={Col} md={6}>
        <Form.Label className="fw-semibold">Priority</Form.Label>
        <Form.Select required>
          <option value="">Select Priority</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </Form.Select>
      </Form.Group>
    </Row>

    <Row className="mt-3">
      <Form.Group as={Col} xs={12}>
        <Form.Label className="fw-semibold">Description</Form.Label>
        <Form.Control as="textarea" rows={3} placeholder="Enter details or notes" />
      </Form.Group>
    </Row>

    <Row className="mt-4">
      <Col xs={12} className="text-center">
        <button  type="submit" className="px-5 py-2 fw-semibold fs-5 formbtn ">
          Add Task
        </button>
      </Col>
    </Row>
  </Form>
</Container>


  )
}

export default ToDoForm