import Link from "next/link";
import {use, useEffect, useState} from "react";
import MainContainer from "../components/MainContainer";


const Users = ({users}) => {

    return (
        <MainContainer>
            <div>
                <Link href={"/"}>
                    Главная
                </Link>
            </div>
            <h1>Users list</h1>
            <ul>
                {users.map(user =>
                    <li key={user.id}>
                    <Link href={`/users/${user.id}`} legacyBehavior>
                        <a> {user.id}, {user.title}</a>
                    </Link>
                    </li>
                )}
            </ul>
        </MainContainer>
    );
};

export default Users;

export async function getStaticProps() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    const users = await response.json()

    return {
        props: {users},
    }
}