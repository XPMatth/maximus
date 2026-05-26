package com.olientregas.backend.dto;

import lombok.Data;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Positive;
import java.math.BigDecimal;

@Data
public class PedidoDTO {

    @NotBlank(message = "Nome do destinatário é obrigatório")
    private String nomeDestinatario;

    @NotBlank(message = "Endereço do destinatário é obrigatório")
    private String enderecoDestinatario;

    @NotNull(message = "Indicador de perecível é obrigatório")
    private Boolean perecivel;

    @NotNull(message = "Valor é obrigatório")
    @Positive(message = "Valor deve ser positivo")
    private BigDecimal valor;
}