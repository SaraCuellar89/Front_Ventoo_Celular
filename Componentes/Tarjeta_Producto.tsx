import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Tarjetas_Productos'
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Tarjeta_Producto = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <TouchableOpacity style={estilos.contenedor_tarjeta_producto} onPress={() => navigation.navigate('Ver_Producto')}>
            <Image
                source={require('../img/foto_prueba.jpg')}
                resizeMode="contain"
                style={estilos.img_tarjeta_producto}
            />
            
            <View style={estilos.caja_info_tarjeta_producto}>
                <Text style={estilos.nombre_tarjeta_producto}>Pintura</Text>
                <Text style={estilos.precio_tarjeta_producto}>$10.000</Text>
            </View>
        </TouchableOpacity>
    )
}

export default Tarjeta_Producto