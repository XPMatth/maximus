package com.olientregas.backend.repository;

import com.olientregas.backend.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface PedidoRepository extends JpaRepository<Pedido, Long> {

    List<Pedido> findByDiaProgramado(LocalDate diaProgramado);
    
    long countByDiaProgramado(LocalDate diaProgramado);
}