import React, { useState } from "react";
import { Switch, Text, TouchableOpacity, View } from "react-native";
import Tarjeta_Producto from "./Tarjeta_Producto";
import estilos from '../Componentes/css/Estilos_Tarjetas_Productos'

type CarritoModalPagoProps = {
    setVisible: (value: boolean) => void;
}

const Info_Carrito: React.FC<CarritoModalPagoProps> = ({ setVisible }) => {

    const [aceptar, setAceptar] = useState(false)

    const Aceptar_Condiciones = () => {
        if(aceptar === false) setAceptar(true)
        else setAceptar(false)
    }

    return(
        <View style={estilos.contenedor_info_carrito}>

            <Text style={estilos.titulo_info_carrito}>Tu Carrito</Text>
            
            <View style={estilos.caja_productos_info_carrito}>

                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>

                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>

                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>

            </View>

            <View style={estilos.caja_pregunta_info_carrito}>
                <Switch
                    value={aceptar}
                    onValueChange={setAceptar}
                />
                <Text>No puedes cancelar el pedido una vez realizado.</Text>
            </View>

            <>
                {aceptar === false ? 
                (
                    <TouchableOpacity style={estilos.btn_desactivado_info_carrito} disabled={true}>
                        <Text style={estilos.texto_btn_comprar_info_carrito}>Comprar</Text>
                    </TouchableOpacity>
                ) : 
                (
                    <TouchableOpacity style={estilos.btn_comprar_info_carrito}  onPress={() => setVisible(true)}>
                        <Text style={estilos.texto_btn_comprar_info_carrito}>Comprar</Text>
                    </TouchableOpacity>
                )}
            </>

        </View>
    )
}

export default Info_Carrito