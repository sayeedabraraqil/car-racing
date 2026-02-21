import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Game() {

  const mountRef = useRef(null);

  useEffect(() => {

    let speed = 0;
    let nitro = 100;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth/window.innerHeight,
      0.1,
      1000
    );

    const renderer = new THREE.WebGLRenderer({ antialias:true });

    renderer.setSize(window.innerWidth, window.innerHeight);

    mountRef.current.appendChild(renderer.domElement);


    const roadGeometry = new THREE.PlaneGeometry(20,200);

    const roadMaterial = new THREE.MeshBasicMaterial({
      color:0x222222
    });

    const road = new THREE.Mesh(roadGeometry, roadMaterial);

    road.rotation.x = -Math.PI/2;

    scene.add(road);


    const carGeometry = new THREE.BoxGeometry(1,1,2);

    const carMaterial = new THREE.MeshBasicMaterial({
      color:0xff0000
    });

    const car = new THREE.Mesh(carGeometry, carMaterial);

    car.position.y = 0.5;

    scene.add(car);


    camera.position.set(0,3,5);


    const light = new THREE.DirectionalLight(0xffffff,1);

    light.position.set(0,10,10);

    scene.add(light);


    const keys = {};

    window.addEventListener("keydown",(e)=>{
      keys[e.key]=true;
    });

    window.addEventListener("keyup",(e)=>{
      keys[e.key]=false;
    });


    function animate(){

      requestAnimationFrame(animate);


      if(keys["w"]){

        speed +=0.01;

      }

      if(keys["s"]){

        speed -=0.01;

      }


      if(keys["Shift"] && nitro>0){

        speed +=0.03;

        nitro -=0.5;

      }
      else{

        nitro +=0.2;

      }


      speed *=0.98;

      car.position.z -= speed;


      camera.position.z = car.position.z +5;

      camera.position.y = car.position.y +3;

      camera.lookAt(car.position);


      renderer.render(scene,camera);

    }

    animate();


  },[]);


  return <div ref={mountRef}></div>;

}