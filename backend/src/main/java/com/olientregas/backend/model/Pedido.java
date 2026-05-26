package com.olientregas.backend.model;

import lombok.Data;
import javax.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDate;


@Data
@Entity
@Table(name = "pedidos")
public class Pedido {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String nomeDestinatario;

    @Column(nullable = false)
    private String enderecoDestinatario;

    @Column(nullable = false)
    private boolean perecivel;

    @Column(nullable = false)
    private BigDecimal valor;

    @Column(nullable = false)
    private LocalDate dataCadastro;

    @Column(nullable = false)
    private LocalDate dataEntrega;

    @Column(nullable = false)
    private LocalDate diaProgramado;

    @Column(nullable = false)
    private boolean entregue = false;

    @Column
    private LocalDate dataEntregaRealizada;
}