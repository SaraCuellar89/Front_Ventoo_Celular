import { Picker } from "@react-native-picker/picker";
import React from "react";
import { View } from "react-native";
import estilos from '../Componentes/css/Estilos_Encabezado';

const Filtros = () => {
    return(
        <View style={estilos.contenendor_filtros}>
            
            <View style={estilos.caja_filtro}>
                <Picker style={estilos.filtro}>
                    <Picker.Item label="Precio" value=""/>
                    <Picker.Item label="Hola richard" value="" />
                </Picker>
            </View>

            <View style={estilos.caja_filtro}>
                <Picker style={estilos.filtro}>
                    <Picker.Item label="Categoria" value=""/>
                    <Picker.Item label="Hola richard" value="" />
                </Picker>
            </View>

        </View>
    )
}

export default Filtros