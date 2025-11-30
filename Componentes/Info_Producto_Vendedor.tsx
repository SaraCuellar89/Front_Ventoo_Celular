import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Tarjetas_Productos'
import Tarjeta_Producto from "./Tarjeta_Producto";
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Info_Producto_Vendedor = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <View style={estilos.contenedor_info_carrito}>
            <Text style={estilos.titulo_info_carrito}>Tus Productos</Text>

            <View style={estilos.caja_productos_info_carrito}>

                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_editar_tarjeta_resena} onPress={() => navigation.navigate('Editar_Producto')}>
                        <Text style={estilos.texto_btn_editar_tarjeta_resena}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>


                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_editar_tarjeta_resena} onPress={() => navigation.navigate('Editar_Producto')}>
                        <Text style={estilos.texto_btn_editar_tarjeta_resena}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>


                <View style={estilos.producto_info_carrito}>
                    <Tarjeta_Producto/>
                    <TouchableOpacity style={estilos.btn_editar_tarjeta_resena} onPress={() => navigation.navigate('Editar_Producto')}>
                        <Text style={estilos.texto_btn_editar_tarjeta_resena}>Editar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={estilos.btn_eliminar_info_carrito}>
                        <Text style={estilos.texto_btn_eliminar_info_carrito}>Eliminar</Text>
                    </TouchableOpacity>
                </View>


            </View>
        </View>
    )
}

export default Info_Producto_Vendedor