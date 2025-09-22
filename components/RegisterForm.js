import React from 'react';
import { Form, Input, Select, Checkbox, DatePicker, Button } from 'antd';

const { Option } = Select;

const extracurricularOptions = ['Basketball', 'Music', 'Art', 'Coding'];

const RegisterForm = ({ onSubmit }) => {
    const [form] = Form.useForm();

    const handleFinish = (values) => {
        const formattedData = {
            ...values,
            birthDate: values.birthDate.format('YYYY-MM-DD'),
        };

        const existing = JSON.parse(localStorage.getItem('students')) || [];
        localStorage.setItem('students', JSON.stringify([...existing, formattedData]));

        onSubmit(formattedData);
        form.resetFields();
    };


    return (
        <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            style={{ maxWidth: 500 }}
        >
            <Form.Item
                label="Full Name"
                name="fullName"
                rules={[{ required: true, message: 'Please enter full name' }]}
            >
                <Input />
            </Form.Item>

            <Form.Item
                label="Class"
                name="class"
                rules={[{ required: true, message: 'Please select class' }]}
            >
                <Select placeholder="Select class">
                    <Option value="10A">10A</Option>
                    <Option value="10B">10B</Option>
                    <Option value="11A">11A</Option>
                </Select>
            </Form.Item>

            <Form.Item
                label="Extracurricular Activity"
                name="extracurricular"
                rules={[{ required: true, message: 'Please select at least one activity' }]}
            >
                <Checkbox.Group options={extracurricularOptions} />
            </Form.Item>

            <Form.Item
                label="Birth Date"
                name="birthDate"
                rules={[{ required: true, message: 'Please select birth date' }]}
            >
                <DatePicker style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item>
                <Button type="primary" htmlType="submit">
                    Register Student
                </Button>
            </Form.Item>
        </Form>
    );
};

export default RegisterForm;
