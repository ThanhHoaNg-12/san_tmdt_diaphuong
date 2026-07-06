package com.wlminus.app.config;

import com.wlminus.app.domain.FileLocationTypeEnum;
import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Properties specific to P 2 Porder.
 * <p>
 * Properties are configured in the {@code application.yml} file.
 * See {@link tech.jhipster.config.JHipsterProperties} for a good example.
 */
@Getter
@Setter
@ConfigurationProperties(prefix = "application", ignoreUnknownFields = false)
public class ApplicationProperties {

    private UploadFile uploadFile = new UploadFile();
    private final Liquibase liquibase = new Liquibase();

    // jhipster-needle-application-properties-property

    public Liquibase getLiquibase() {
        return liquibase;
    }

    // jhipster-needle-application-properties-property-getter

    public static class Liquibase {

        private Boolean asyncStart = true;

        public Boolean getAsyncStart() {
            return asyncStart;
        }

        public void setAsyncStart(Boolean asyncStart) {
            this.asyncStart = asyncStart;
        }
    }
    // jhipster-needle-application-properties-property-class

    @Getter
    @Setter
    public static class UploadFile {

        private final NativeModeConfig nativeMode = new NativeModeConfig();
        private FileLocationTypeEnum mode = FileLocationTypeEnum.NATIVE;

        @Getter
        @Setter
        public static class NativeModeConfig {

            private String relativePath = "/upload";
        }
    }
}
