package com.wlminus.app.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.io.Serial;
import java.io.Serializable;
import java.util.UUID;

@Entity
@Table(name = "app_file")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AppFile extends AbstractAuditingEntity<UUID> implements Serializable {

    @Serial
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id")
    private UUID id;

    @Column(name = "name", length = 500, nullable = false)
    @NotNull
    @Size(max = 500)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(name = "file_type", nullable = false)
    @NotNull
    private FileTypeEnum type;

    @Enumerated(EnumType.STRING)
    @Column(name = "file_location_type", nullable = false)
    @NotNull
    @Builder.Default
    private FileLocationTypeEnum locationType = FileLocationTypeEnum.NATIVE;

    @NotNull
    @Column(name = "storage_id", nullable = false)
    private UUID storageId;

    @Column(name = "storage_path", nullable = false)
    @NotNull
    @JsonIgnore
    private String storagePath;

    @Column(name = "size", nullable = false)
    @NotNull
    @JsonIgnore
    private Long size;
}
