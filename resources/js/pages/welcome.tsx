import Layout from '@/layouts/Layout';
import { useState } from 'react';

export default function Welcome({
    name,
    email,
    age,
}: {
    name: string;
    email: string;
    age: number;
}) {
    const [age1, setAge1] = useState(age);
    return (
        <Layout>
            <div className="welcome">
                <h1>Welcome to the app!</h1>
                <p>This is the welcome page.</p>
                <p>Name: {name}</p>
                <p>Email: {email}</p>
                <p>Age: {age1}</p>
            </div>
            <button onClick={() => setAge1(age1 + 1)}>
                Click me to grow my age
            </button>
        </Layout>
    );
}
