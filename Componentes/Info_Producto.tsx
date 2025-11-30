import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Tarjetas_Productos'

const Info_Producto = () => {

    const [cantidad, setCantidad] = useState(0)

    const Aumentar = () => {
        setCantidad(cantidad + 1)
    }

    const Disminuir = () => {
        setCantidad(cantidad - 1)
    }

    return(
        <View style={estilos.contenedor_info_producto}>

            <View style={estilos.caja_info_producto}>
                
                <Text style={estilos.titulo_info_producto}>Pintura</Text>

                <Image
                    source={require('../img/foto_prueba.jpg')}
                    resizeMode="contain"
                    style={estilos.img_info_producto}
                />

                <Text style={estilos.descripcion_info_producto}>pero hay algunos detalles importantes que pueden estar causando que el Picker no se vea como esperas</Text>

                <Text style={estilos.precio_info_producto}>$10.000</Text>

                <Text style={estilos.cantidad_info_producto}>Cantidad: 10</Text>

                <View style={estilos.caja_cantidad_info_producto}>

                    <TouchableOpacity onPress={Disminuir} style={estilos.boton_info_producto}>
                        <Text style={estilos.texto_boton_info_producto}>-</Text>
                    </TouchableOpacity>
                    

                    <Text style={estilos.precio_info_producto}>{cantidad}</Text>

                    <TouchableOpacity onPress={Aumentar} style={estilos.boton_info_producto}>
                        <Text style={estilos.texto_boton_info_producto}>+</Text>
                    </TouchableOpacity>

                </View>

                <TouchableOpacity style={estilos.btn_subir_formu_resena}>
                    <Text style={estilos.texto_btn_subir_formu_resena}>Agregar</Text>
                </TouchableOpacity>

            </View>

            <TouchableOpacity style={estilos.caja_vendedor_info_producto}>

                <Image
                    source={require('../img/avatar.png')}
                    resizeMode="contain"
                    style={estilos.img_vendedor_info_producto}
                />

                <Text>Vendedor</Text>

            </TouchableOpacity>
        </View>
    )
}

export default Info_Producto