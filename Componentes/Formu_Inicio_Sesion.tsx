import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import estilos from '../Componentes/css/Estilos_Formularios'
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from "../App";

type navigationProp = NativeStackNavigationProp<RootStackParamList, "Principal">;

const Formu_Inicio_Sesion = () => {

    const navigation = useNavigation<navigationProp>();

    return(
        <View style={estilos.contenedor_formu_inicio_sesion}>

            <Text style={estilos.titulo_formu_inicio_sesion}>Inicio de Sesión</Text>
            
            <View style={estilos.caja_inputs_formu_inicio_sesion}>
                <TextInput placeholder="Escribe una reseña" placeholderTextColor="#153B40" style={estilos.inputs_formu_inicio_sesion}/>

                <TextInput placeholder="Contraseña" placeholderTextColor="#153B40" secureTextEntry={true} style={estilos.inputs_formu_inicio_sesion}/>
            </View>

            <View style={estilos.caja_btns_formu_inicio_sesion}>
                <TouchableOpacity style={estilos.btn_entrar_formu_inicio_sesion}>
                    <Text style={estilos.texto_btn_entrar_formu_inicio_sesion}>Entrar</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={() => navigation.navigate('Registro')}>
                    <Text style={estilos.texto_link_formu_inicio_sesion}>No tengo una cuenta</Text>
                </TouchableOpacity>
            </View>

        </View>
    )
}

export default Formu_Inicio_Sesion