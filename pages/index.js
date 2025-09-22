import LayoutApp from '../components/LayoutApp';
import { Typography, Button, Divider } from 'antd';



export default function Dashboard() {
  return (
    <LayoutApp>
      <Typography.Title>Welcome to the Student Dashboard</Typography.Title>
      <Divider />
      <a href="/register"><Button type="primary">Register Student</Button></a>
      <a href="/student"><Button style={{ marginLeft: 8 }}>View Student List</Button></a>
    </LayoutApp>
  );
}
