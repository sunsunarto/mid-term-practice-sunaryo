import React, { useState } from 'react';
import { useRouter } from 'next/router';
import LayoutApp from '../components/LayoutApp';
import RegisterForm from '../components/RegisterForm';
import { Card, Descriptions } from 'antd';

export default function RegisterPage() {
  const [submittedData, setSubmittedData] = useState(null);
  const router = useRouter();

  const handleSubmit = (data) => {
    setSubmittedData(data);
    router.push('/student'); 
  };

  return (
    <LayoutApp>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px' }}>
        <div style={{ flex: 1, minWidth: 300 }}>
          <RegisterForm onSubmit={handleSubmit} />
        </div>

        <div style={{ flex: 1, minWidth: 300 }}>
          <Card title="Preview Submitted Data" bordered>
            {submittedData ? (
              <Descriptions column={1}>
                <Descriptions.Item label="Full Name">{submittedData.fullName}</Descriptions.Item>
                <Descriptions.Item label="Class">{submittedData.class}</Descriptions.Item>
                <Descriptions.Item label="Extracurricular">
                  {submittedData.extracurricular.join(', ')}
                </Descriptions.Item>
                <Descriptions.Item label="Birth Date">
                  {submittedData.birthDate}
                </Descriptions.Item>
              </Descriptions>
            ) : (
              <p>No data submitted yet.</p>
            )}
          </Card>
        </div>
      </div>
    </LayoutApp>
  );
}
