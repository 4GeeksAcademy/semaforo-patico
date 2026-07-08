import React, {useState} from "react";


//create your first component
const Home = () => {

const [selectedColor, setSelectedColor ] = useState("red");

	return (
			<div className="semaforo">
			<div className="Poste"> </div>
			<div className="CajadeLuz">
			<div className={selectedColor === "red" ? "Luzred selected" : "Luzred"}
			onClick={() => setSelectedColor("red")}></div>
			<div className={selectedColor === "yellow" ? "Luzyellow selected" : "Luzyellow"}
			onClick={() => setSelectedColor("yellow")}></div>
			<div className={selectedColor === "green" ? "Luzgreen selected" : "Luzgreen"}
			onClick={() => setSelectedColor("green")}></div>
			</div>
			</div>
			);
	};
	
	export default Home;