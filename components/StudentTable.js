import React from 'react';
import { Table, Tag } from 'antd';

const StudentTable = ({ students }) => {
  const columns = [
    {
      title: 'Full Name',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Class',
      dataIndex: 'class',
      key: 'class',
    },
    {
      title: 'Extracurricular',
      dataIndex: 'extracurricular',
      key: 'extracurricular',
      render: (activities) => (
        <>
          {activities.map((activity) => (
            <Tag color="blue" key={activity}>
              {activity}
            </Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Birth Date',
      dataIndex: 'birthDate',
      key: 'birthDate',
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={students}
      pagination={{ pageSize: 5 }}
      bordered
    />
  );
};

export default StudentTable;
