package com.olientregas.backend.service;

import com.olientregas.backend.dto.PedidoDTO;
import com.olientregas.backend.exception.PedidoNaoEncontradoException;
import com.olientregas.backend.model.Pedido;
import com.olientregas.backend.repository.PedidoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PedidoService {

    private static final int MAX_PEDIDOS_POR_DIA = 6;
    private final PedidoRepository pedidoRepository;

    @Transactional
    public Pedido cadastrar(PedidoDTO dto) {
        Pedido pedido = new Pedido();
        pedido.setNomeDestinatario(dto.getNomeDestinatario());
        pedido.setEnderecoDestinatario(dto.getEnderecoDestinatario());
        pedido.setPerecivel(dto.getPerecivel());
        pedido.setValor(dto.getValor());

        LocalDate hoje = LocalDate.now();
        pedido.setDataCadastro(hoje);

        int prazo = dto.getPerecivel() ? 2 : 3;
        pedido.setDataEntrega(hoje.plusDays(prazo));
        pedido.setDiaProgramado(proximoDiaDisponivel(hoje));

        return pedidoRepository.save(pedido);
    }

    @Transactional
    public Pedido editar(Long id, PedidoDTO dto) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new PedidoNaoEncontradoException(id));

        pedido.setNomeDestinatario(dto.getNomeDestinatario());
        pedido.setEnderecoDestinatario(dto.getEnderecoDestinatario());
        pedido.setValor(dto.getValor());

        if (pedido.isPerecivel() != dto.getPerecivel()) {
            pedido.setPerecivel(dto.getPerecivel());
            int prazo = dto.getPerecivel() ? 2 : 3;
            pedido.setDataEntrega(pedido.getDataCadastro().plusDays(prazo));
        }

        return pedidoRepository.save(pedido);
    }

    @Transactional
    public void deletar(Long id) {
        if (!pedidoRepository.existsById(id)) {
            throw new PedidoNaoEncontradoException(id);
        }
        pedidoRepository.deleteById(id);
    }

    public Pedido buscarPorId(Long id) {
        return pedidoRepository.findById(id)
                .orElseThrow(() -> new PedidoNaoEncontradoException(id));
    }

    public List<Pedido> listarPorDia(LocalDate data) {
        return pedidoRepository.findByDiaProgramado(data);
    }

    public List<Pedido> listarPorDiaOrdenado(LocalDate data) {
        List<Pedido> pedidos = pedidoRepository.findByDiaProgramado(data);
        pedidos.sort(Comparator
                .comparing(Pedido::isPerecivel).reversed()
                .thenComparing(Pedido::getDataEntrega));
        return pedidos;
    }

    @Transactional
    public Pedido marcarEntregue(Long id) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new PedidoNaoEncontradoException(id));
        pedido.setEntregue(true);
        pedido.setDataEntregaRealizada(LocalDate.now());
        return pedidoRepository.save(pedido);
    }

    @Transactional
    public List<Pedido> marcarTodosDiaEntregue(LocalDate data) {
        List<Pedido> pedidos = pedidoRepository.findByDiaProgramado(data);
        pedidos.forEach(p -> {
            p.setEntregue(true);
            p.setDataEntregaRealizada(LocalDate.now());
        });
        return pedidoRepository.saveAll(pedidos);
    }

    public BigDecimal calcularValorFinal(Pedido pedido) {
        LocalDate dataReferencia = pedido.isEntregue()
                ? pedido.getDataEntregaRealizada()
                : LocalDate.now();

        if (!dataReferencia.isAfter(pedido.getDataEntrega())) {
            return pedido.getValor();
        }

        long diasAtraso = ChronoUnit.DAYS.between(pedido.getDataEntrega(), dataReferencia);
        double percentualDesconto = pedido.isPerecivel() ? 0.40 : 0.20;
        double desconto = diasAtraso * percentualDesconto;

        if (desconto >= 1.0) return BigDecimal.ZERO;

        BigDecimal fator = BigDecimal.valueOf(1.0 - desconto);
        return pedido.getValor().multiply(fator).max(BigDecimal.ZERO);
    }

    public List<Map<String, Object>> gerarAgenda() {
        List<Map<String, Object>> agenda = new ArrayList<>();
        LocalDate dia = proximoDiaUtil(LocalDate.now());

        for (int i = 0; i < 5; i++) {
            if (i > 0) {
                dia = proximoDiaUtil(dia.plusDays(1));
            }

            List<Pedido> pedidos = pedidoRepository.findByDiaProgramado(dia);
            long entregues = pedidos.stream().filter(Pedido::isEntregue).count();
            BigDecimal valorEstimado = pedidos.stream()
                    .map(this::calcularValorFinal)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            Map<String, Object> item = new HashMap<>();
            item.put("data", dia.toString());
            item.put("totalPedidos", pedidos.size());
            item.put("entregues", entregues);
            item.put("capacidadeRestante", MAX_PEDIDOS_POR_DIA - pedidos.size());
            item.put("valorEstimado", valorEstimado);
            agenda.add(item);
        }
        return agenda;
    }

    private LocalDate proximoDiaUtil(LocalDate data) {
        while (data.getDayOfWeek().getValue() >= 6) {
            data = data.plusDays(1);
        }
        return data;
    }

    private LocalDate proximoDiaDisponivel(LocalDate data) {
        LocalDate dia = proximoDiaUtil(data);
        while (pedidoRepository.countByDiaProgramado(dia) >= MAX_PEDIDOS_POR_DIA) {
            dia = proximoDiaUtil(dia.plusDays(1));
        }
        return dia;
    }
}
