
package com.email.writer;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = {
    "GEMINI_URL=https://example.com/",
    "GEMINI_KEY=test-key"
})
class EmailWriterApplicationTests {

    @Test
    void contextLoads() {
    }
}
