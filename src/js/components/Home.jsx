import { Button } from "bootstrap";
import React, { useEffect, useState } from "react";
import Todolist from "./Todolist";

//create your first component
const Home = () => {
    return (
        <div className="text-center">
            <Todolist /> 
        </div>
    );
};


export default Home;