import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import estilos  from "./css/Estilos_Menu";
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Caja_Opciones = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <View style={estilos.contenedor_opcion}>

            <Text style={estilos.titulo_opciones}>Opciones</Text>

            <TouchableOpacity style={estilos.btn_opcion} onPress={() => navigation.navigate('Inicio_Sesion')}>
                <Text style={estilos.texto_btn_opcion}>Iniciar Sesión</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.btn_opcion} onPress={() => navigation.navigate('Compra')}>
                <Text style={estilos.texto_btn_opcion}>Ver Productos</Text>
            </TouchableOpacity>

            <TouchableOpacity style={estilos.btn_opcion} onPress={() => navigation.navigate('Inicio')}>
                <Text style={estilos.texto_btn_opcion}>Chat Bot</Text>
            </TouchableOpacity>
        </View>
    )
}

export default Caja_Opciones