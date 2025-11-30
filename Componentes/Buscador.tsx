import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Encabezado';

const Buscador = () => {

    return(
        <View style={estilos.contenedor_buscador}>
            <TextInput style={estilos.input_buscador} placeholder="Buscar" placeholderTextColor="#153B40"/>
        </View>
    )
}

export default Buscador