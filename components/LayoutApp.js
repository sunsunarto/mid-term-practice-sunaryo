"use client"
import React from 'react';
import { Layout, Menu, Breadcrumb } from 'antd';
import { DashboardOutlined, TeamOutlined, FormOutlined, BookOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/router';

const { Header, Content, Footer, Sider } = Layout;

const LayoutApp = ({ children }) => {
  const router = useRouter();
  const path = router.pathname;

  const breadcrumbMap = {
    '/': 'Dashboard',
    '/student': 'Student List',
    '/register': 'Registration',
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider breakpoint="lg" collapsedWidth="0">
        <div style={{ height: 32, margin: 16, color: 'white', fontWeight: 'bold' }}>
          Student Dashboard
        </div>
        <Menu theme="dark" mode="inline" selectedKeys={[path]}>
          <Menu.Item key="/" icon={<DashboardOutlined />}>
            <Link href="/">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="/student" icon={<TeamOutlined />}>
            <Link href="/student">Student List</Link>
          </Menu.Item>
          <Menu.Item key="/register" icon={<FormOutlined />}>
            <Link href="/register">Registration</Link>
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px' }}>
          <h1 style={{ margin: 0 }}>📚 Student Management System</h1>
        </Header>

        <Content style={{ margin: '24px 16px 0' }}>
          <Breadcrumb style={{ marginBottom: 16 }}>
            <Breadcrumb.Item>Home</Breadcrumb.Item>
            <Breadcrumb.Item>{breadcrumbMap[path]}</Breadcrumb.Item>
          </Breadcrumb>
          <div style={{ padding: 24, background: '#fff', minHeight: 360 }}>
            {children}
          </div>
        </Content>

        <Footer style={{ textAlign: 'center' }}>
          ©{new Date().getFullYear()} Student Dashboard by Sunaryo
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutApp;
